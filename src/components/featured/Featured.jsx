



import React, { useEffect, useState } from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import "./featured.scss";

import {
  CircularProgressbar,
  buildStyles
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

const Featured = () => {
  const [progress, setProgress] = useState(0);



useEffect(() => {
  const timer = setInterval(() => {
    setProgress((prev) => {
      if (prev >= 100) {
        return 0;
      }
      return prev + 1;
    });
  }, 20);

  return () => clearInterval(timer);
}, []);


  // useEffect(() => {
  //   const timer = setInterval(() => {
  //     setProgress((prev) => {
  //        if (prev >= 100) {
  //          clearInterval(timer);
  //          return 100;
  //        }
  //       return prev + 1;
  //     });
  //   }, 20);

  //   return () => clearInterval(timer);
  // }, []);

  return (
    <div className="featured">
      <div className="top">
        <h1 className="title">Total Revenue</h1>
        <MoreVertIcon fontSize="small" />
      </div>

      <div className="bottom">
        <div className="featuredChart">
          <CircularProgressbar
            value={progress}
            text={`${progress}%`}
            styles={buildStyles({
              pathTransitionDuration: 0.0,
              trailColor: "#82ca9d",
              pathColor: "#210876",
              textColor: "#210876"
            })}
          />
        </div>
        <p className="title">Total sales made today</p>
      </div>
    </div>
  );
};

export default Featured;
