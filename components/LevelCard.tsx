type LevelCardProps = {
    icon: string;
    title: string;
    bestFor: string;
    description: string[];
    delay?: number;
    bestForLabel?: string;
    descLabel?: string;
  };
  
  export default function LevelCard({
    icon,
    title,
    bestFor,
    description,
    delay = 0,
    bestForLabel = "Best for:",
    descLabel = "Description:",
  }: LevelCardProps) {
    return (
      <div
        className="level-card"
        style={{ animationDelay: `${delay}s` }}
      >
        <div className="level-content">
          <div>
            <h2>
              {icon} {title}
            </h2>
  
            <p className="best-for">
              <strong>{bestForLabel}</strong> {bestFor}
            </p>
  
            <h3>{descLabel}</h3>
  
            <ul>
              {description.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
  
          
        </div>
      </div>
    );
  }