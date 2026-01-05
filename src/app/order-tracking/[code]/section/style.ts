import { Timeline } from "antd"
import styled from "styled-components"

export const TimelineDetailOrderTracking = styled(Timeline)`
  margin-left: 0;
  .ant-timeline-item-content {
    margin-left: 20px;
    padding: 3px 0;
    height: 52px !important;
  }
  .ant-timeline-item-last {
    display: none;
  }
  .ant-timeline-item-tail {
    height: 32px !important;
    background-color: #efefef;
  }
  .ant-timeline-item {
    padding: 0;
    margin-bottom: -10px;
  }
`
