import Lesson from "@/components/Lesson";
import quiz from "./quiz";
import styles from "./styles.module.css";
import Demo0 from "./examples/Example01";
import Demo1 from "./examples/Example02";
import Demo2 from "./examples/Example03";
import Demo3 from "./examples/Example04";
import Demo4 from "./exercises/Exercise01";
import Demo5 from "./solutions/Solution01";
import Demo6 from "./exercises/Exercise02";
import Demo7 from "./solutions/Solution02";
export default function Page() {
  return (
    <div className={styles.lesson}>
      <Lesson
        index={16}
        quiz={quiz}
        demos={[
          <Demo0 key="0" />,
          <Demo1 key="1" />,
          <Demo2 key="2" />,
          <Demo3 key="3" />,
          <Demo4 key="4" />,
          <Demo5 key="5" />,
          <Demo6 key="6" />,
          <Demo7 key="7" />,
        ]}
      />
    </div>
  );
}
