import Calculator from './Components1/Calculator/Calculator'
import Counter from './Components1/Counter/Counter'
import HiddenSearchBar from './Components1/HiddenSearchBar/HiddenSearchBar'
import Meals from './Components1/Meals/Meals'
import Testimonials from './Components1/Testimonials/Testimonials'
import Todo from './Components1/TODO/Todo'
import ToggleBackGroundColor from './Components1/ToogleBackGroundColor/ToggleBackGroundColor'
import { accordionData } from './Components1/Accordions/utils/content'
import Accordion from './Components1/Accordions/Accordion'
import Form from './Components1/Form/Form'

const App = () => {
  return (
    <div>
      {/* <Counter /> */}
      {/* <Todo /> */}
      {/* <Meals /> */}
      {/* <Calculator /> */}
      {/* <ToggleBackGroundColor /> */}
      {/* <HiddenSearchBar /> */}
      {/* <Testimonials /> */}
      {/* <div className='accordion'>
        {accordionData.map(({title, content}) => 
          <Accordion title={title}  content={content} />
        )}
      </div> */}
      <Form />
    </div>
  )
}

export default App