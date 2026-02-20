function News({ newsImage, showMore, setShowMore }) {
  return (
    <section className="news">
      <h2>News & Highlights</h2>

      <div className="news-wrap">
        <img src={newsImage} className="news-image" />

        <div className="news-card">
          <p>
            McDonald’s to hire 5,000 people.
            {showMore && (
              <span>
                {" "}
                The expansion plan includes new outlets across
                multiple cities to increase employment and growth.
              </span>
            )}
          </p>

          <span
            className="read-more"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? "Read less" : "Read more"}
          </span>
        </div>
      </div>
    </section>
  );
}

export default News;
