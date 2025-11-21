import React from 'react'
import { Bookmark } from "lucide-react";

export const card = (props) => {
  const {joblist}=props;
  console.log(joblist);
  
  
  

  return (
    <div className="card">
        <div>
          <div className="top">
            <img
              src={joblist.brandLogo}
              alt=""
            />
            <button>
              save <Bookmark />
            </button>
          </div>

          <div className="center">
            <h3>
              {joblist.companyName}<span>{joblist.datePosted}</span>
            </h3>
            <h2>{joblist.post}</h2>
            <div className="tag">
              <h4>{joblist.tag1}</h4>
              <h4>{joblist.tag2}</h4>
            </div>
          </div>
        </div>

        <div className="bottom">
          <div>
            <h3>{joblist.pay}</h3>
            <p>{joblist.location}</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
  )
}
export default card;