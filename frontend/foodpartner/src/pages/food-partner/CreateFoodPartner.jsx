import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import '../auth/auth.css'

const CreateFoodPartner = () => {
    const navigate = useNavigate()
    const [errorMsg, setErrorMsg] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()
        setErrorMsg('')
        setIsSubmitting(true)

        const formData = new FormData(event.currentTarget)

        try {
            await axios.post('http://localhost:3000/api/food', formData, {
                withCredentials: true,
            })
            navigate('/', { replace: true })
        } catch (error) {
            const data = error.response?.data
            setErrorMsg(
                error.response?.status === 401
                    ? 'Please log in as a food partner before uploading a video.'
                    : typeof data === 'string'
                        ? data
                        : data?.message || 'Could not upload the video. Please try again.'
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-card" aria-labelledby="upload-title">
                <Link className="auth-brand" to="/" aria-label="Foodpartner home">
                    <span className="auth-brand-mark" aria-hidden="true">f</span>
                    <span>foodpartner</span>
                </Link>

                <div className="auth-heading">
                    <p className="auth-audience">FOR FOOD PARTNERS</p>
                    <h1 id="upload-title">Share a food video</h1>
                    <p className="auth-description">
                        Add a short video and description to feature your food in the home feed.
                    </p>
                </div>

                {errorMsg && <p className="auth-error" role="alert">{errorMsg}</p>}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="auth-field">
                        <label htmlFor="food-name">Food name</label>
                        <input
                            id="food-name"
                            name="name"
                            type="text"
                            placeholder="e.g. House-made ramen"
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="food-description">Description</label>
                        <textarea
                            id="food-description"
                            name="description"
                            rows="4"
                            placeholder="Tell customers what makes it special"
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="food-video">Video</label>
                        <input
                            id="food-video"
                            name="video"
                            type="file"
                            accept="video/*"
                            required
                        />
                    </div>

                    <button className="auth-submit" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Uploading…' : 'Upload video'}
                    </button>
                </form>

                <div className="auth-footer">
                    Not signed in as a food partner? <Link to="/food-partner/login">Sign in</Link>
                </div>
            </section>
        </main>
    )
}

export default CreateFoodPartner
