import {lessons} from "../lessonData";
import S4MoreEquationsLesson from "../S4MoreEquationsLesson";
export default function Page(){return <S4MoreEquationsLesson lesson={lessons.find(x=>x.number==="9.2")!}/>;}
