import { useRecommendations } from "../hooks/useRecommendations";

export default function BookRecommendations() {
    
    const {
        recommendations,
        loading,
        error,
        hasfetched,
        refreshRecommendations
    } = useRecommendations();

    return (
        <section className="recommendations-section">
          
            <div className="section-heading-row">
                <div>
                    <p className=" small-label">
                        PERSONALIZED FOR YOU
                    </p>

                    <h2>Recommended for You</h2>

                    <p>
                        Discover your next favorite book based on
                        your reading history and preferences.
                    </p>
                </div>

                <button type="button" className="primary-button" onClick={refreshRecommendations} disabled={loading}>
                    {loading ? "Finding books..."
                        : hasfetched 
                        ? "Refresh Recommendations"
                        : "Generate Recommendations"}
                </button>

            </div>

            {!loading && !error 
                && hasfetched
                && recommendations.length === 0 
                && ( 
                    <p>
                        Generate recommendations to discover 
                        books selected just for you.
                    </p>
                    )
            }

            {!loading && !error
                && hasfetched 
                && recommendations.length === 0 
                && (
                    <p>
                        No recommendations were found.
                        Try adding more books to your library.
                    </p>
                )
            }

            <div className="recommendations-grid">
                {recommendations.map((book) => (

                    <article className="recommendation-card" key={book.googleBooksId}>

                        {book.thumbnail && (
                            <img className="recommendation-cover" src={book.thumbnail} alt={`Cover of ${book.title}`}/>
                        )}

                        <div className="recommendation-content">

                            <h3>{book.title}</h3>

                            <p className="recommendation-author">
                                {book.author}
                            </p>

                            <div className="recommendation-reason">
                                <p className="small-label">
                                    WHY WE PICKED THIS
                                </p>

                                <p>{book.recommendationReason}</p>
                            </div>

                        </div>

                    </article>

                ))}
                

            </div>


        </section>
    )

}