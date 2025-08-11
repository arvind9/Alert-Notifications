// Write your code here
import {GrFormClose} from 'react-icons/gr'
import './index.css'

const Notification = props => (
  <div className="li-items">
    {props.children}
    <GrFormClose className="icon" />
  </div>
)

export default Notification
