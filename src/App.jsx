import React from "react";
import Card  from './components/card'

export const App = () => {
const jobOpenings = [
  {
    id: 1,
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hour",
    location: "Bangalore, India"
  },
  {
    id: 2,
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hour",
    location: "Hyderabad, India"
  },
  {
    id: 3,
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    datePosted: "3 weeks ago",
    post: "Frontend Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$50/hour",
    location: "Mumbai, India"
  },
  {
    id: 4,
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hour",
    location: "Delhi, India"
  },
  {
    id: 5,
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "10 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hour",
    location: "Pune, India"
  },
  {
    id: 6,
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "4 days ago",
    post: "Data Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hour",
    location: "Bangalore, India"
  },
  {
    id: 7,
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    datePosted: "1 week ago",
    post: "AI Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$62/hour",
    location: "Hyderabad, India"
  },
  {
    id: 8,
    brandLogo: "data:image/png;base64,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",
    companyName: "IBM",
    datePosted: "6 days ago",
    post: "Machine Learning Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$58/hour",
    location: "Kolkata, India"
  },
  {
    id: 9,
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    datePosted: "2 days ago",
    post: "GPU Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hour",
    location: "Chennai, India"
  },
  {
    id: 10,
    brandLogo: "https://logo.clearbit.com/openai.com",
    companyName: "OpenAI",
    datePosted: "8 weeks ago",
    post: "Research Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hour",
    location: "Remote"
  }
];



  return (
    <div className="parent">
      {jobOpenings.map((ele)=>{
        return <Card key={ele.id} joblist={ele}></Card>
      })}
    </div>
  );
};
export default App;
