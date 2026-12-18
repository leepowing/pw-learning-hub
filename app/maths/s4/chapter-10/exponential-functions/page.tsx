import {lessons} from "../lessonData";
import S4ExponentialLesson from "../S4ExponentialLesson";
export default function Page(){return <S4ExponentialLesson lesson={lessons.find(x=>x.number==="10.3")!}/>;}
