import LevelCard from "@/components/LevelCard";
import "@/styles/levels.css";

export default function AboutLevelsPage() {
  return (
    <div className="flex justify-center">
  <div className="w-full max-w-4xl">
    {
           <div className="container ">
           <h1 className="title">Before We Begin</h1>
     
           <p className="subtitle">
           Answer the questions honestly to receive a personalized assessment and feedback.
           </p>
     
           <div className="levels-wrapper">
             <LevelCard
               icon="📝 "
               title="Assessment Overview"
               bestFor=" Anyone who wants to understand their current mental well-being"
               description={[
                 "Complete questionnaire",
                 "Covers stress, anxiety, and mood",
                 "Easy and straightforward questions",
               ]}
               delay={0}
             />
     
             <LevelCard
               icon="🎯 "
               title="Accurate Evaluation"
               bestFor="Getting reliable results."
               description={[
                 "Responses are carefully analyzed",
                 "Based on validated assessment methods",
                 "Designed to provide meaningful insights",
               ]}
               delay={0.2}
             />
     
             <LevelCard
               icon="📊"
               title="Automatic Level Detection"
               bestFor="Understanding your current status."
               description={[
                 "No need to choose a level",
                 "Your score determines your level automatically",
                 "Reflects your overall assessment results",
               ]}
               delay={0.4}
             />
     
             <LevelCard
               icon="💡 "
               title="Personalized Feedback"
               bestFor=" Learning what to do next."
               description={[
                 "Clear explanation of results",
                 "Helpful recommendations",
                 "Guidance based on your responses",
               ]}
               delay={0.6}
             />
           </div>
         </div>
    }
  </div>
</div>










  );
}