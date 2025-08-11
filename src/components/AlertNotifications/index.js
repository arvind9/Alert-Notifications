// Write your code here
import {Component} from 'react'
import {AiFillCheckCircle} from 'react-icons/ai'
import {RiErrorWarningFill} from 'react-icons/ri'
import {MdWarning, MdInfo} from 'react-icons/md'
import Notification from '../Notification'
import './index.css'

class AlertNotifications extends Component {
  render() {
    return (
      <div className="bg">
        <h1>Alert Notifications</h1>
        <Notification>
          <div>
            <div className="icon-type green">
              <AiFillCheckCircle className="icon" />
              <h1 className="green">Success</h1>
            </div>
            <p>You can access all the files in the folder</p>
          </div>
        </Notification>
        <Notification>
          <div>
            <div className="icon-type red">
              <RiErrorWarningFill className="icon" />
              <h1 className="red">Error</h1>
            </div>
            <p>
              Sorry, you are not authorized to have access to delete the file
            </p>
          </div>
        </Notification>
        <Notification>
          <div>
            <div className="icon-type yellow">
              <MdWarning className="icon" />
              <h1 className="yellow">Warning</h1>
            </div>
            <p>Viewers of this file can see comments and suggestions</p>
          </div>
        </Notification>
        <Notification>
          <div>
            <div className="icon-type blue">
              <MdInfo className="icon" />
              <h1 className="blue">Info</h1>
            </div>
            <p>Anyone on the internet can view these files</p>
          </div>
        </Notification>
      </div>
    )
  }
}

export default AlertNotifications
