import {
  Hero,
  Artists,
  Genre,
  Welcome,
  WhySingerlia,
  MissionGrowth,
  PartyExperience,
  Reviews,
  PostReviewCTA,
} from "@/components/pageComponents/Home";

// Hidden for now — set to true to bring the "Trusted by Customers and Artists" section back.
const SHOW_REVIEWS = false;

const Home = () => {
  return (
    <div>
      <Hero />
      <Artists />
      <Genre />
      <Welcome />
      <WhySingerlia />
      <MissionGrowth />
      <PartyExperience />
      {SHOW_REVIEWS && <Reviews />}
      <PostReviewCTA />
    </div>
  );
};

export default Home;
