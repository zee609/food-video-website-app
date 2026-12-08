import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import './profile.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const getVideoId = (video, index) => {
    if (typeof video === 'object' && video !== null) {
        return String(video._id ?? video.id ?? video.videoId ?? index);
    }
    return String(video ?? index);
};

const getVideoLabel = (video, index) => {
    if (typeof video === 'object' && video !== null) {
        return video.title ?? video.description ?? video.name ?? `Video ${index + 1}`;
    }
    return video || `Video ${index + 1}`;
};

const Profile = () => {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!id) return;

        let isMounted = true;
        setLoading(true);
        setError(null);

        axios
            .get(`${API_BASE_URL}/api/food-partner/food-partner/${id}`, { withCredentials: true })
            .then((response) => {
                if (!isMounted) return;
                const payload = response.data;
                const partner =
                    payload?.foodPartner ??
                    payload?.partner ??
                    payload?.data ??
                    (payload && typeof payload === 'object' && !Array.isArray(payload) ? payload : null);

                const items =
                    partner?.foodItems ??
                    partner?.videos ??
                    payload?.foodItems ??
                    [];

                setProfile(partner);
                setVideos(Array.isArray(items) ? items : []);
            })
            .catch((err) => {
                if (!isMounted) return;
                const status = err.response?.status;
                const serverMessage = err.response?.data?.message;
                setError(
                    serverMessage ||
                    (status === 404
                        ? `Food partner not found (404) for ID: ${id}`
                        : err.message || 'Failed to load profile')
                );
                setProfile(null);
                setVideos([]);
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, [id]);

    const avatarUrl =
        profile?.avatar ||
        profile?.profilePicture ||
        profile?.image ||
        profile?.photo ||
        '';

    const videoList = Array.isArray(videos) ? videos : [];

    return (
        <main className="partner-profile-page">
            <div className="partner-profile">
                <Link className="partner-profile-home" to="/" aria-label="Back to home">
                    <span aria-hidden="true">←</span>
                    <span>Bite Back</span>
                </Link>

                <section className="partner-overview" aria-labelledby="partner-name">
                    <div className="partner-identity">
                        <div className="partner-avatar" aria-hidden={!avatarUrl}>
                            {avatarUrl ? (
                                <img
                                    src={avatarUrl}
                                    alt={profile?.name || profile?.businessName || 'Business avatar'}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                                />
                            ) : (
                                <svg viewBox="0 0 48 48" focusable="false">
                                    <circle cx="24" cy="17" r="8" />
                                    <path d="M8 41c1.7-8.1 7.6-12.2 16-12.2S38.3 32.9 40 41" />
                                </svg>
                            )}
                        </div>
                        <div className="partner-details">
                            <h1 id="partner-name">
                                {profile?.Businessname || profile?.businessName || profile?.name || 'Food partner'}
                            </h1>
                            {profile?.address && <p>{profile.address}</p>}
                        </div>
                    </div>

                    <div className="partner-stats" aria-label="Business statistics">
                        <article className="partner-stat">
                            <span className="partner-stat-label">Total Meals</span>
                            <strong>{profile?.totalMeals ?? 0}</strong>
                        </article>
                        <article className="partner-stat">
                            <span className="partner-stat-label">People Served</span>
                            <strong>{profile?.peopleServed ?? 0}</strong>
                        </article>
                    </div>
                </section>

                <section className="partner-videos" aria-labelledby="partner-videos-title">
                    <div className="partner-videos-heading">
                        <div>
                            <p className="partner-eyebrow">FROM OUR KITCHEN</p>
                            <h2 id="partner-videos-title">Food videos</h2>
                        </div>
                        <span className="partner-video-count">{videoList.length} videos</span>
                    </div>

                    {loading && <p>Loading videos...</p>}
                    {error && <p role="alert">{error}</p>}

                    {!loading && !error && videoList.length === 0 && (
                        <p>No food videos available yet.</p>
                    )}

                    <div className="partner-video-grid">
                        {videoList.map((video, index) => {
                            const videoId = getVideoId(video, index);
                            const label = getVideoLabel(video, index);

                            return (
                                <article className="partner-video-card" key={videoId}>
                                    <div className="partner-video-placeholder">
                                        <video
                                            className="partner-video-preview"
                                            src={typeof video === 'object' ? video.video : ''}
                                            poster={typeof video === 'object' ? video.posterUrl : undefined}
                                            controls
                                            muted
                                            playsInline
                                            preload="metadata"
                                            aria-label={label}
                                        />
                                    </div>
                                    <p className="partner-video-label">{label}</p>
                                </article>
                            );
                        })}
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Profile;