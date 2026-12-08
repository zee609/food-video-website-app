import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const Icon = ({ name, filled = false }) => {
    const shared = {
        fill: filled ? 'currentColor' : 'none',
        stroke: 'currentColor',
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        strokeWidth: 1.8,
    };

    const paths = {
        heart: <path d="M20.8 8.7c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3Z" />,
        comment: <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.4-.8L4 20l1.8-4.3a7.5 7.5 0 1 1 14.2-4.2Z" />,
        bookmark: <path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-3.8L6 21V4.8Z" />,
        home: <><path d="m3.5 10 8.5-7 8.5 7" /><path d="M5.5 9v11h13V9M9.5 20v-6h5v6" /></>,
        plus: <path d="M12 5v14M5 12h14" />,
    };

    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            {...shared}
        >
            {paths[name]}
        </svg>
    );
};

const Home = () => {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [likedIds, setLikedIds] = useState([]);
    const [savedIds, setSavedIds] = useState([]);
    const [activeTab, setActiveTab] = useState('home');
    const [commentingOn, setCommentingOn] = useState(null);
    const [commentDraft, setCommentDraft] = useState('');
    const [localComments, setLocalComments] = useState({});
    const videoRefs = useRef([]);

    useEffect(() => {
        let isMounted = true;

        axios
            .get(`${API_BASE_URL}/api/food`, { withCredentials: true })
            .then((response) => {
                if (!isMounted) return;
                const list = Array.isArray(response.data)
                    ? response.data
                    : response.data?.foodItems ?? response.data?.foods ?? response.data?.data ?? [];
                setVideos(list);
            })
            .catch((err) => {
                console.error('Error fetching videos:', err);
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, []);

    const visibleVideos = activeTab === 'saved'
        ? videos.filter((item, index) => savedIds.includes(item._id || index))
        : videos;

    useEffect(() => {
        if (visibleVideos.length === 0) return undefined;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const videoEl = entry.target;
                    if (entry.isIntersecting) {
                        videoEl.play().catch(() => {});
                    } else {
                        videoEl.pause();
                    }
                });
            },
            { threshold: 0.7 }
        );

        videoRefs.current.forEach((video) => {
            if (video) observer.observe(video);
        });

        return () => observer.disconnect();
    }, [visibleVideos]);

    const toggleItem = (setIds, id) => {
        setIds((current) => current.includes(id)
            ? current.filter((savedId) => savedId !== id)
            : [...current, id]);
    };

    const submitComment = (event) => {
        event.preventDefault();
        const text = commentDraft.trim();
        if (!text || commentingOn === null) return;

        setLocalComments((current) => ({
            ...current,
            [commentingOn]: [...(current[commentingOn] || []), text],
        }));
        setCommentDraft('');
    };

    const activeCommentItem = visibleVideos.find(
        (item, index) => (item._id || index) === commentingOn
    );

    return (
        <main className="home-shell">
            <div className="home-device">
                <header className="home-header">
                    <Link className="home-brand" to="/" aria-label="Bite Back home">
                        <span className="home-brand-mark" aria-hidden="true">B</span>
                        <span>Bite Back</span>
                    </Link>
                    <span className="home-header-label">Discover</span>
                </header>

                <div className="home-feed" aria-label="Food videos">
                    {visibleVideos.map((item, index) => {
                        const itemId = item._id || index;
                        const partnerId =
                            item.foodPartner?._id ||
                            item.foodPartner ||
                            item.foodpartner?._id ||
                            item.foodpartner;
                        const partner =
                            typeof item.foodPartner === 'object'
                                ? item.foodPartner
                                : typeof item.foodpartner === 'object'
                                    ? item.foodpartner
                                    : null;
                        const liked = likedIds.includes(itemId);
                        const saved = savedIds.includes(itemId);
                        const likeCount = Number(
                            item.likesCount ?? item.likeCount ?? item.likes?.length ?? 0
                        ) + (liked ? 1 : 0);
                        const comments = localComments[itemId] || [];

                        return (
                            <article className="home-reel" key={itemId}>
                                <video
                                    ref={(element) => { videoRefs.current[index] = element; }}
                                    className="home-video"
                                    src={item.video}
                                    poster={item.posterUrl}
                                    muted
                                    loop
                                    playsInline
                                    aria-label={`Food video ${index + 1}`}
                                />
                                <div className="home-video-shade" aria-hidden="true" />

                                <aside className="home-actions" aria-label="Video actions">
                                    <button
                                        className={`home-action${liked ? ' is-active' : ''}`}
                                        type="button"
                                        aria-label={liked ? 'Unlike video' : 'Like video'}
                                        aria-pressed={liked}
                                        onClick={() => toggleItem(setLikedIds, itemId)}
                                    >
                                        <Icon name="heart" filled={liked} />
                                        <span>{likeCount}</span>
                                    </button>
                                    <button
                                        className="home-action"
                                        type="button"
                                        aria-label="View comments"
                                        onClick={() => setCommentingOn(itemId)}
                                    >
                                        <Icon name="comment" />
                                        <span>
                                            {Number(item.commentsCount ?? item.commentCount ?? item.comments?.length ?? 0)
                                                + comments.length}
                                        </span>
                                    </button>
                                    <button
                                        className={`home-action${saved ? ' is-active' : ''}`}
                                        type="button"
                                        aria-label={saved ? 'Remove from saved' : 'Save video'}
                                        aria-pressed={saved}
                                        onClick={() => toggleItem(setSavedIds, itemId)}
                                    >
                                        <Icon name="bookmark" filled={saved} />
                                        <span>{saved ? 'Saved' : 'Save'}</span>
                                    </button>
                                </aside>

                                <div className="home-caption">
                                    <span className="home-eyebrow">MADE FOR YOUR NEXT CRAVING</span>
                                    {(partner?.Businessname || partner?.businessName || partner?.name) && (
                                        <p className="home-business">
                                            {partner.Businessname || partner.businessName || partner.name}
                                        </p>
                                    )}
                                    <p className="home-description">
                                        {item.description || 'A little something delicious is waiting for you.'}
                                    </p>
                                    {partner?.address && (
                                        <p className="home-address">{partner.address}</p>
                                    )}
                                    {partnerId && (
                                        <Link className="home-store-link" to={`/food-partner/${partnerId}`}>
                                            Visit store <span aria-hidden="true">↗</span>
                                        </Link>
                                    )}
                                </div>
                            </article>
                        );
                    })}

                    {!loading && visibleVideos.length === 0 && (
                        <div className="home-empty">
                            <span className="home-empty-icon"><Icon name={activeTab === 'saved' ? 'bookmark' : 'home'} /></span>
                            <h1>{activeTab === 'saved' ? 'Your saved bites' : 'Fresh finds are on the way'}</h1>
                            <p>
                                {activeTab === 'saved'
                                    ? 'Tap the bookmark on a video to keep it here.'
                                    : 'Food videos from local spots will show up here.'}
                            </p>
                        </div>
                    )}
                    {loading && (
                        <div className="home-empty" role="status">
                            <span className="home-loader" />
                            <p>Finding something delicious…</p>
                        </div>
                    )}
                </div>

                <nav className="home-nav" aria-label="Main navigation">
                    <button
                        className={`home-nav-item${activeTab === 'home' ? ' is-active' : ''}`}
                        type="button"
                        aria-current={activeTab === 'home' ? 'page' : undefined}
                        onClick={() => setActiveTab('home')}
                    >
                        <Icon name="home" />
                        <span>Home</span>
                    </button>
                    <Link className="home-create-button" to="/create-food" aria-label="Create a food post">
                        <Icon name="plus" />
                    </Link>
                    <button
                        className={`home-nav-item${activeTab === 'saved' ? ' is-active' : ''}`}
                        type="button"
                        aria-current={activeTab === 'saved' ? 'page' : undefined}
                        onClick={() => setActiveTab('saved')}
                    >
                        <Icon name="bookmark" filled={activeTab === 'saved'} />
                        <span>Saved</span>
                    </button>
                </nav>

                {commentingOn !== null && activeCommentItem && (
                    <div className="home-comments-backdrop" onClick={() => setCommentingOn(null)}>
                        <section
                            className="home-comments"
                            aria-label="Comments"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <div className="home-comments-heading">
                                <div>
                                    <span className="home-eyebrow">JOIN THE CONVERSATION</span>
                                    <h2>Comments</h2>
                                </div>
                                <button
                                    className="home-close-button"
                                    type="button"
                                    aria-label="Close comments"
                                    onClick={() => setCommentingOn(null)}
                                >
                                    ×
                                </button>
                            </div>
                            <div className="home-comment-list">
                                {(Array.isArray(activeCommentItem.comments) ? activeCommentItem.comments : [])
                                    .map((comment, index) => (
                                        <p className="home-comment" key={`existing-${index}`}>
                                            {typeof comment === 'string' ? comment : comment.text || comment.content}
                                        </p>
                                    ))}
                                {commentsForItem(localComments, commentingOn).map((comment, index) => (
                                    <p className="home-comment home-comment-own" key={`new-${index}`}>
                                        {comment}
                                    </p>
                                ))}
                                {(!activeCommentItem.comments?.length
                                    && commentsForItem(localComments, commentingOn).length === 0) && (
                                    <p className="home-no-comments">Be the first to share a thought.</p>
                                )}
                            </div>
                            <form className="home-comment-form" onSubmit={submitComment}>
                                <input
                                    aria-label="Write a comment"
                                    placeholder="Add a comment…"
                                    value={commentDraft}
                                    onChange={(event) => setCommentDraft(event.target.value)}
                                />
                                <button type="submit" disabled={!commentDraft.trim()}>Post</button>
                            </form>
                        </section>
                    </div>
                )}
            </div>

            <style>{`
                .home-shell {
                    --home-accent: #d86d45;
                    --home-ink: #24352e;
                    --home-muted: #aab4ae;
                    position: relative;
                    display: grid;
                    min-height: 100dvh;
                    place-items: center;
                    overflow: hidden;
                    background: #e9eee9;
                    color: #fff;
                    font-family: inherit;
                }
                .home-device {
                    position: relative;
                    width: min(100%, 520px);
                    height: 100dvh;
                    overflow: hidden;
                    background: #18211c;
                    isolation: isolate;
                    box-shadow: 0 24px 80px rgb(26 39 29 / 18%);
                }
                .home-header {
                    position: absolute;
                    z-index: 4;
                    top: 0;
                    right: 0;
                    left: 0;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: max(20px, env(safe-area-inset-top)) 22px 18px;
                    pointer-events: none;
                }
                .home-brand {
                    display: inline-flex;
                    align-items: center;
                    gap: 9px;
                    color: #fff;
                    font-size: 1.08rem;
                    font-weight: 750;
                    letter-spacing: -.03em;
                    text-decoration: none;
                    text-shadow: 0 2px 14px rgb(0 0 0 / 35%);
                    pointer-events: auto;
                }
                .home-brand-mark {
                    display: grid;
                    width: 31px;
                    height: 31px;
                    place-items: center;
                    border-radius: 11px;
                    background: var(--home-accent);
                    color: white;
                    font-size: 17px;
                    font-weight: 850;
                }
                .home-header-label {
                    color: rgb(255 255 255 / 84%);
                    font-size: .79rem;
                    font-weight: 650;
                    letter-spacing: .12em;
                    text-transform: uppercase;
                    text-shadow: 0 2px 10px rgb(0 0 0 / 35%);
                }
                .home-feed {
                    width: 100%;
                    height: 100%;
                    overflow-y: auto;
                    overscroll-behavior-y: contain;
                    scroll-snap-type: y mandatory;
                    scrollbar-width: none;
                }
                .home-feed::-webkit-scrollbar { display: none; }
                .home-reel {
                    position: relative;
                    width: 100%;
                    height: 100%;
                    min-height: 520px;
                    overflow: hidden;
                    background: linear-gradient(145deg, #71624b, #293d32 56%, #1a251e);
                    scroll-snap-align: start;
                    scroll-snap-stop: always;
                }
                .home-video {
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    z-index: 0;
                }
                .home-video-shade {
                    position: absolute;
                    z-index: 1;
                    inset: 0;
                    background:
                        linear-gradient(180deg, rgb(15 22 17 / 25%) 0%, transparent 28%),
                        linear-gradient(0deg, rgb(12 17 13 / 79%) 0%, rgb(12 17 13 / 35%) 32%, transparent 69%);
                    pointer-events: none;
                }
                .home-actions {
                    position: absolute;
                    z-index: 2;
                    right: 17px;
                    bottom: calc(164px + env(safe-area-inset-bottom));
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 19px;
                }
                .home-action {
                    display: flex;
                    min-width: 46px;
                    flex-direction: column;
                    align-items: center;
                    gap: 4px;
                    padding: 0;
                    border: 0;
                    background: transparent;
                    color: #fff;
                    cursor: pointer;
                    font: inherit;
                    font-size: .73rem;
                    font-weight: 650;
                    text-shadow: 0 1px 5px rgb(0 0 0 / 55%);
                    transition: transform .18s ease, color .18s ease;
                }
                .home-action:hover { transform: scale(1.08); }
                .home-action svg {
                    width: 29px;
                    height: 29px;
                    filter: drop-shadow(0 2px 5px rgb(0 0 0 / 30%));
                }
                .home-action.is-active { color: #ff9075; }
                .home-action:nth-child(3).is-active { color: #ffd18a; }
                .home-caption {
                    position: absolute;
                    z-index: 2;
                    right: 82px;
                    bottom: calc(101px + env(safe-area-inset-bottom));
                    left: 22px;
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 8px;
                }
                .home-eyebrow {
                    color: rgb(255 255 255 / 76%);
                    font-size: .62rem;
                    font-weight: 750;
                    letter-spacing: .14em;
                }
                .home-business {
                    margin: 0;
                    font-size: 1.06rem;
                    font-weight: 750;
                }
                .home-description {
                    display: -webkit-box;
                    overflow: hidden;
                    margin: 0;
                    color: rgb(255 255 255 / 92%);
                    font-size: .88rem;
                    line-height: 1.45;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: 2;
                }
                .home-address {
                    overflow: hidden;
                    max-width: 100%;
                    margin: 0;
                    color: rgb(255 255 255 / 75%);
                    font-size: .75rem;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
                .home-store-link {
                    display: inline-flex;
                    min-height: 37px;
                    align-items: center;
                    gap: 8px;
                    margin-top: 3px;
                    padding: 0 14px;
                    border-radius: 999px;
                    background: #fff;
                    color: #26362e;
                    font-size: .79rem;
                    font-weight: 750;
                    text-decoration: none;
                    transition: background .18s ease, transform .18s ease;
                }
                .home-store-link:hover {
                    transform: translateY(-1px);
                    background: #f2e9dd;
                }
                .home-nav {
                    position: absolute;
                    z-index: 5;
                    right: 0;
                    bottom: 0;
                    left: 0;
                    display: flex;
                    height: calc(76px + env(safe-area-inset-bottom));
                    align-items: center;
                    justify-content: space-around;
                    padding: 6px 23px env(safe-area-inset-bottom);
                    border-top: 1px solid rgb(255 255 255 / 13%);
                    background: rgb(20 29 24 / 88%);
                    backdrop-filter: blur(18px);
                }
                .home-nav-item {
                    display: flex;
                    min-width: 66px;
                    flex-direction: column;
                    align-items: center;
                    gap: 3px;
                    padding: 3px 8px;
                    border: 0;
                    background: transparent;
                    color: rgb(255 255 255 / 62%);
                    cursor: pointer;
                    font: inherit;
                    font-size: .66rem;
                    font-weight: 600;
                    transition: color .18s ease;
                }
                .home-nav-item svg { width: 23px; height: 23px; }
                .home-nav-item.is-active { color: #fff; }
                .home-create-button {
                    display: grid;
                    width: 48px;
                    height: 48px;
                    place-items: center;
                    border-radius: 17px;
                    background: var(--home-accent);
                    color: #fff;
                    box-shadow: 0 7px 20px rgb(216 109 69 / 35%);
                    text-decoration: none;
                    transition: transform .18s ease, background .18s ease;
                }
                .home-create-button svg { width: 26px; height: 26px; }
                .home-create-button:hover {
                    transform: translateY(-2px);
                    background: #c85c35;
                }
                .home-empty {
                    display: flex;
                    width: 100%;
                    height: 100%;
                    min-height: 520px;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 32px;
                    background:
                        radial-gradient(ellipse at 50% 40%, rgb(74 103 77 / 58%), transparent 58%),
                        linear-gradient(145deg, #38453a, #19231d);
                    text-align: center;
                    scroll-snap-align: start;
                }
                .home-empty h1 {
                    max-width: 300px;
                    margin: 19px 0 8px;
                    font-size: clamp(1.35rem, 5vw, 1.8rem);
                    letter-spacing: -.04em;
                }
                .home-empty p {
                    max-width: 285px;
                    margin: 0;
                    color: rgb(255 255 255 / 72%);
                    font-size: .9rem;
                    line-height: 1.5;
                }
                .home-empty-icon {
                    display: grid;
                    width: 58px;
                    height: 58px;
                    place-items: center;
                    border: 1px solid rgb(255 255 255 / 22%);
                    border-radius: 20px;
                    background: rgb(255 255 255 / 9%);
                    color: #f4c59d;
                }
                .home-empty-icon svg { width: 27px; height: 27px; }
                .home-loader {
                    width: 31px;
                    height: 31px;
                    border: 3px solid rgb(255 255 255 / 25%);
                    border-top-color: #fff;
                    border-radius: 50%;
                    animation: home-spin .8s linear infinite;
                }
                @keyframes home-spin { to { transform: rotate(360deg); } }
                .home-comments-backdrop {
                    position: absolute;
                    z-index: 8;
                    inset: 0;
                    display: flex;
                    align-items: flex-end;
                    justify-content: center;
                    background: rgb(0 0 0 / 46%);
                }
                .home-comments {
                    display: flex;
                    width: 100%;
                    max-height: 70%;
                    flex-direction: column;
                    padding: 22px 20px calc(92px + env(safe-area-inset-bottom));
                    border-radius: 22px 22px 0 0;
                    background: #fff;
                    color: #26352d;
                    box-shadow: 0 -12px 40px rgb(0 0 0 / 15%);
                }
                .home-comments-heading {
                    display: flex;
                    align-items: flex-start;
                    justify-content: space-between;
                    padding-bottom: 15px;
                    border-bottom: 1px solid #edf0ed;
                }
                .home-comments-heading .home-eyebrow { color: #89968d; }
                .home-comments-heading h2 {
                    margin: 4px 0 0;
                    font-size: 1.25rem;
                    letter-spacing: -.03em;
                }
                .home-close-button {
                    width: 33px;
                    height: 33px;
                    border: 0;
                    border-radius: 50%;
                    background: #f0f3f0;
                    color: #425047;
                    cursor: pointer;
                    font-size: 1.4rem;
                    line-height: 1;
                }
                .home-comment-list {
                    display: flex;
                    min-height: 72px;
                    flex: 1;
                    flex-direction: column;
                    gap: 10px;
                    overflow-y: auto;
                    padding: 14px 0;
                }
                .home-comment, .home-no-comments {
                    margin: 0;
                    color: #3b4940;
                    font-size: .88rem;
                    line-height: 1.45;
                    overflow-wrap: anywhere;
                }
                .home-comment-own { color: #51745c; }
                .home-no-comments { color: #89948c; }
                .home-comment-form {
                    display: flex;
                    gap: 9px;
                    padding-top: 12px;
                    border-top: 1px solid #edf0ed;
                }
                .home-comment-form input {
                    width: 100%;
                    min-width: 0;
                    height: 43px;
                    padding: 0 14px;
                    border: 1px solid #e4e9e4;
                    border-radius: 999px;
                    outline: none;
                    background: #f7f9f7;
                    color: #26352d;
                    font: inherit;
                    font-size: .85rem;
                }
                .home-comment-form input:focus { border-color: #8da895; }
                .home-comment-form button {
                    padding: 0 15px;
                    border: 0;
                    border-radius: 999px;
                    background: var(--home-accent);
                    color: #fff;
                    cursor: pointer;
                    font: inherit;
                    font-size: .82rem;
                    font-weight: 700;
                }
                .home-comment-form button:disabled {
                    cursor: default;
                    opacity: .48;
                }
                @media (min-width: 600px) {
                    .home-device {
                        width: min(100% - 48px, 480px);
                        height: min(900px, calc(100dvh - 48px));
                        border: 1px solid rgb(255 255 255 / 65%);
                        border-radius: 25px;
                    }
                    .home-reel, .home-empty { min-height: 100%; }
                    .home-nav { border-radius: 0 0 24px 24px; }
                    .home-comments { padding-bottom: 24px; border-radius: 22px; }
                }
                @media (min-width: 1024px) {
                    .home-shell {
                        background:
                            radial-gradient(ellipse at 50% 40%, #f8faf7 0, #e6ece6 58%, #dce5dd 100%);
                    }
                    .home-device {
                        width: min(100% - 80px, 500px);
                        height: min(920px, calc(100dvh - 64px));
                        border-radius: 28px;
                        box-shadow: 0 30px 90px rgb(30 45 34 / 22%);
                    }
                    .home-nav { border-radius: 0 0 27px 27px; }
                }
                @media (max-width: 359px) {
                    .home-actions { right: 11px; gap: 14px; }
                    .home-caption { right: 68px; left: 16px; }
                    .home-header { padding-right: 16px; padding-left: 16px; }
                }
                @media (prefers-reduced-motion: reduce) {
                    .home-shell *, .home-shell *::before, .home-shell *::after {
                        scroll-behavior: auto !important;
                        animation-duration: .01ms !important;
                        animation-iteration-count: 1 !important;
                        transition-duration: .01ms !important;
                    }
                }
            `}</style>
        </main>
    );
};

const commentsForItem = (comments, itemId) => comments[itemId] || [];

export default Home;
