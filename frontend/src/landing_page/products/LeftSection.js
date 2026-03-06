import React from "react";
// props are come from the parent component productpage
function LeftSection({
  imagesURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5 border-top">
      <div className="row">
        <div className="col-6 ">
          <img src={imagesURL} />
        </div>
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a style={{textDecoration:"none"}} href={tryDemo}>Try Demo<i class="fa fa-long-arrow-right" aria-hidden="true"></i>
</a>
            <a href={learnMore} style={{marginLeft:"50px" , textDecoration:"none"}} >Learn more<i class="fa fa-long-arrow-right" aria-hidden="true"></i>
</a>
          </div>
          <div className="mt-3">
            <a href={googlePlay}>
              {" "}
              <img src="media/images/googlePlayBadge.svg" />{" "}
            </a>
            <a href={appStore}>
              {" "}
              <img   style={{marginLeft:"50px"}} src="media/images/appstoreBadge.svg" />{" "}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
