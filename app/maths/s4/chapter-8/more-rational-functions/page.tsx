import S4RationalFunctionsLesson from "../S4RationalFunctionsLesson";
import {lessons} from "../lessonData";
export default function Page(){return <S4RationalFunctionsLesson lesson={lessons.find(x=>x.number==="8.3")!}/>;}
