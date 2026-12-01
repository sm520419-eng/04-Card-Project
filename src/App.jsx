import Card from "./components/Card";

const App = () => {
  const jobs = [
  { 
    id: 1,
    brandlogo: "https://cdn.simpleicons.org/google/4285F4",
    name: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    level: "Junior Level",
    time: "Full Time",
    pay: "$40/hr",
    location: "Bengaluru, India"
  },
  {
    id: 2,
    brandlogo:  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR219NyRGtXLVUBJC_dNea7ZjYjhB-WxZfIo_khbnNCxA&s=10",
    name: "Microsoft",
    datePosted: "10 days ago",
    post: "Java Developer",
    level: "Senior Level",
    time: "Full Time",
    pay: "$55/hr",
    location: "Hyderabad, India"
  },
  {
    id: 3,
    brandlogo:  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi6U-KSnY_r4hsTsVxDuaaM1suHkBJRHcyaf65xF5PJQ&s=10",
    name: "Amazon",
    datePosted: "2 weeks ago",
    post: "Backend Developer",
    level: "Mid Level",
    time: "Full Time",
    pay: "$45/hr",
    location: "Mumbai, India"
  },
  {
    id: 4,
    brandlogo: "https://cdn.simpleicons.org/meta/0866FF",
    name: "Meta",
    datePosted: "3 days ago",
    post: "React Developer",
    level: "Junior Level",
    time: "Part Time",
    pay: "$35/hr",
    location: "Pune, India"
  },
  {
    id: 5,
    brandlogo: "https://cdn.simpleicons.org/apple/000000",
    name: "Apple",
    datePosted: "1 week ago",
    post: "iOS Developer",
    level: "Senior Level",
    time: "Full Time",
    pay: "$60/hr",
    location: "Bengaluru, India"
  },
  {
    id: 6,
    brandlogo: "https://cdn.simpleicons.org/netflix/E50914",
    name: "Netflix",
    datePosted: "4 days ago",
    post: "Software Engineer",
    level: "Mid Level",
    time: "Full Time",
    pay: "$50/hr",
    location: "Mumbai, India"
  },
  {
    id: 7,
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8favTahpsMbTYo8qzxiGFWWgeNcg0_of3sjaaQGOpSA&s=10",
    name: "Adobe",
    datePosted: "6 days ago",
    post: "UI/UX Developer",
    level: "Junior Level",
    time: "Contract",
    pay: "$38/hr",
    location: "Noida, India"
  },
  {
    id: 8,
    brandlogo: "https://cdn.simpleicons.org/nvidia/76B900",
    name: "NVIDIA",
    datePosted: "2 weeks ago",
    post: "Python Developer",
    level: "Senior Level",
    time: "Full Time",
    pay: "$65/hr",
    location: "Hyderabad, India"
  },
  {
    id: 9,
    brandlogo: "https://cdn.simpleicons.org/intel/0071C5",
    name: "Intel",
    datePosted: "10 weeks ago",
    post: "Software Developer",
    level: "Mid Level",
    time: "Full Time",
    pay: "$42/hr",
    location: "Bengaluru, India"
  },
  {
    id: 10,
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT56m1402i8R91l2dvvuKylYGUoA7ykvL5pCBoQM3McQw&s=10",
    name: "Oracle",
    datePosted: "12 days ago",
    post: "Database Developer",
    level: "Senior Level",
    time: "Full Time",
    pay: "$58/hr",
    location: "Chennai, India"
  }
];
console.log(jobs);

  return (
    <div className="parent">
      {jobs.map((elem) => (
        <div key={elem.id}>
          <Card company={elem.name} post={elem.post} level={elem.level} time={elem.time} pay={elem.pay} location={elem.location} datePosted={elem.datePosted} brandlogo={elem.brandlogo} />
        </div>
      ))}
    </div>  
  );
};

export default App;
