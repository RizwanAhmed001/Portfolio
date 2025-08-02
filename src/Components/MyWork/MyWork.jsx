import "./MyWork.css"
import mywork_data from "../../assets/mywork";

function MyWork(){
  return(
    <div id="work" className="mywork">
      <div className="mywork-title">
        <h1>My Latest Work</h1>
      </div>
      <div className="mywork-container">
        {
          mywork_data.map((work, index) => {
            return(
              <a href={work.w_link} target="_blank"><img key={index} className="mywork-image" src={work.w_img} alt="Image" /></a>
            )
          })
        }
      </div>
      <div className="mywork-showmore">
        <p>Show More</p>
        <p>&rarr;</p>
      </div>
    </div>
  )
}
export default MyWork;