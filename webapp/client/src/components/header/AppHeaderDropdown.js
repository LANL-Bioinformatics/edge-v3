import { NavLink } from 'react-router-dom'
import {
  CDropdown,
  CDropdownHeader,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
} from '@coreui/react'
import {
  cilFile,
  cilSettings,
  cilGrid,
  cilListNumbered,
  cilCloudUpload,
  cilList,
  cilPeople,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { FaUserCircle } from 'react-icons/fa'
import { MdLogout } from 'react-icons/md'
import { colors } from 'src/util'
import config from 'src/config'

const AppHeaderDropdown = (props) => {
  const userName = props.user.profile
    ? props.user.profile.firstName + ' ' + props.user.profile.lastName
    : 'undefined'
  const onLogoutClick = (e) => {
    e.preventDefault()
    props.logout()
  }

  return (
    <CDropdown variant="nav-item">
      <CDropdownToggle placement="bottom-end" className="py-0" caret={false}>
        <span className="edge-header-orcid">
          <FaUserCircle color={colors.app} size={30} className="edge-header-orcid-icon" />
          <span className="edge-header-no-min">
            &nbsp;&nbsp;{props.user.profile.firstName} {props.user.profile.lastName}
          </span>
        </span>
      </CDropdownToggle>
      <CDropdownMenu className="pt-0" placement="bottom-end">
        <CDropdownHeader className="bg-body-secondary fw-semibold mb-2">Projects</CDropdownHeader>
        <CDropdownItem to="/user/projects" as={NavLink}>
          <CIcon icon={cilGrid} className="me-2" />
          My Projects
        </CDropdownItem>
        <CDropdownItem to="/user/allprojects" as={NavLink}>
          <CIcon icon={cilGrid} className="me-2" />
          All Projects Available to Me
        </CDropdownItem>
        <CDropdownItem to="/user/jobqueue" as={NavLink}>
          <CIcon icon={cilListNumbered} className="me-2" />
          Job Queue
        </CDropdownItem>
        {config.APP.UPLOAD_IS_ENABLED && (
          <>
            <CDropdownHeader className="bg-body-secondary fw-semibold mb-2">Files</CDropdownHeader>
            <CDropdownItem to="/user/uploads" as={NavLink}>
              <CIcon icon={cilCloudUpload} className="me-2" />
              My Uploads
            </CDropdownItem>
          </>
        )}
        {props.user && props.user.profile && props.user.profile.role === 'admin' && (
          <>
            <CDropdownHeader className="bg-body-secondary fw-semibold mb-2">
              Admin Tools
            </CDropdownHeader>
            <CDropdownItem to="/admin/projects" as={NavLink}>
              <CIcon icon={cilList} className="me-2" />
              Manage Projects
            </CDropdownItem>
            {config.APP.BULK_SUBMISSIONS_IS_ENABLED && (
              <CDropdownItem to="/admin/bulkSubmissions" as={NavLink}>
                <CIcon icon={cilFile} className="me-2" />
                Manage Bulk Submissions
              </CDropdownItem>
            )}
            {config.APP.UPLOAD_IS_ENABLED && (
              <CDropdownItem to="/admin/uploads" as={NavLink}>
                <CIcon icon={cilFile} className="me-2" />
                Manage Uploads
              </CDropdownItem>
            )}
            <CDropdownItem to="/admin/users" as={NavLink}>
              <CIcon icon={cilPeople} className="me-2" />
              Manage Users
            </CDropdownItem>
          </>
        )}
        <CDropdownHeader className="bg-body-secondary fw-semibold mb-2">Account</CDropdownHeader>
        <CDropdownItem to="/user/profile" as={NavLink}>
          <CIcon icon={cilSettings} className="me-2" />
          Profile
        </CDropdownItem>
        <CDropdownItem onClick={onLogoutClick}>
          <MdLogout size={18} className="edge-header-orcid-icon" />
          &nbsp;&nbsp;Logout
        </CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  )
}

export default AppHeaderDropdown
