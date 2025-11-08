import React from "react";

const Footer = ({ completedTaskCount = 0, activeTaskCount = 0 }) => {
  return (
    <>
      {completedTaskCount + activeTaskCount > 0 && (
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {completedTaskCount > 0 && (
              <>
                Amazing, you have completed {completedTaskCount} task
                {activeTaskCount > 0 &&
                  `, just ${activeTaskCount} task(s) left to go!`}
              </>
            )}
            {completedTaskCount === 0 && activeTaskCount > 0 && (
              <>You have to complete {activeTaskCount} task!</>
            )}
          </p>
        </div>
      )}
    </>
  );
};

export default Footer;
