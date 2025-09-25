import { Button } from "antd";
import React from "react";

const CButton = (props) => {
  const { title, onClick, classNames, type } = props;
  return (
    <div>
      <Button classNames={classNames} onClick={onClick} type={type}>
        {title}
      </Button>
    </div>
  );
};

export default CButton;
