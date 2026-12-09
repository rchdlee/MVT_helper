import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import {
  setStartTimeIRL,
  setEndTimeIRL,
  setMetadataValue,
} from "./store/annotation-slice";
import Metadata from "./Metadata";

const UserInputs = (props) => {
  const [inputsMenuIsOpen, setInputsMenuIsOpen] = useState(false);

  const filePathRef = useRef();
  const dispatch = useDispatch();
  const metadataRedux = props.reduxState.metadata;

  console.log(props.reduxState.metadata);

  const toggleInputMenuHandler = () => {
    setInputsMenuIsOpen((prev) => !prev);
  };

  const setStartTimeIRLHandler = (e) => {
    dispatch(setStartTimeIRL(e.target.value));
  };
  const setEndTimeIRLHandler = (e) => {
    dispatch(setEndTimeIRL(e.target.value));
  };

  const setMetadataHandler = (e) => {
    const category = e.target.id;
    const value = e.target.value;

    console.log(category, value);
    dispatch(
      setMetadataValue({
        category,
        value,
      }),
    );
  };

  return (
    <div className="">
      <div className="bg-pink-100 p-2">
        <div className="flex">
          {inputsMenuIsOpen && (
            <div className="flex gap-1 justify-between">
              <div className="flex flex-wrap gap-x-1">
                <div>
                  <div
                    onClick={() => props.handleSeek(0)}
                    className="group flex items-end gap-1 cursor-default"
                  >
                    <label
                      htmlFor="video_start_time"
                      className="text-xs group-hover:underline"
                      // onClick={() => props.handleSeek(0)}
                    >
                      Start
                    </label>
                    <p className="text-red-700">*</p>
                    <p>⏪</p>

                    {/* <button onClick={() => props.handleSeek(0)}>Go to start</button> */}
                  </div>
                  <input
                    type="text"
                    id="video_start_time"
                    className="border-[1px] text-sm px-[2px]"
                    onBlur={setStartTimeIRLHandler}
                    // defaultValue={props.reduxState.startTimeIRL}
                    defaultValue={props.reduxState.metadata.video_start_time}
                    placeholder="HH:MM:SS:mmm"
                  />
                </div>
                <div>
                  <div
                    onClick={() => props.handleSeek(props.videoState?.duration)}
                    className="group flex items-end gap-1"
                  >
                    <label
                      htmlFor="video_end_time"
                      className="text-xs group-hover:underline"
                    >
                      End
                    </label>
                    <p className="text-red-700">*</p>
                    <p className="cursor-default">⏩</p>
                    {/* <button
                onClick={() => props.handleSeek(props.videoState?.duration)}
              >
                Go to end
              </button> */}
                  </div>
                  <input
                    type="text"
                    id="video_end_time"
                    className="border-[1px] text-sm px-[2px]"
                    onBlur={setEndTimeIRLHandler}
                    // defaultValue={props.reduxState.endTimeIRL}
                    defaultValue={props.reduxState.metadata.video_end_time}
                    placeholder="HH:MM:SS:mmm"
                  />
                </div>
                <div className="">
                  <div>
                    <label htmlFor="first_mouse_enter_time" className="text-xs">
                      First Mouse Enter Time
                    </label>
                  </div>
                  <input
                    type="text"
                    id="first_mouse_enter_time"
                    className="border-[1px] text-sm px-[2px]"
                    placeholder="hh:mm:ss"
                    defaultValue={metadataRedux.first_mouse_enter_time}
                    onBlur={setMetadataHandler}
                  />
                </div>
                <div className="">
                  <div>
                    <label htmlFor="native_fps" className="text-xs">
                      Native FPS
                    </label>
                  </div>
                  <input
                    type="text"
                    id="native_fps"
                    className="border-[1px] text-sm px-[2px]"
                    placeholder="0.133s>7.5; 0.667s>1.5"
                    defaultValue={metadataRedux.native_fps}
                    onBlur={setMetadataHandler}
                  />
                </div>
                <div className="">
                  <div>
                    <label htmlFor="group" className="text-xs">
                      Group
                    </label>
                  </div>
                  <input
                    type="text"
                    id="group"
                    className="border-[1px] text-sm px-[2px]"
                    placeholder="e.g., TeenF"
                    defaultValue={metadataRedux.group}
                    onBlur={setMetadataHandler}
                  />
                </div>
                <div className="">
                  <div>
                    <label htmlFor="cohort" className="text-xs">
                      Cohort
                    </label>
                  </div>
                  <input
                    type="text"
                    id="cohort"
                    className="border-[1px] text-sm px-[2px]"
                    placeholder="e.g., TeenF2"
                    defaultValue={metadataRedux.cohort}
                    onBlur={setMetadataHandler}
                  />
                </div>
                <div className="">
                  <div>
                    <label htmlFor="date" className="text-xs">
                      MVT Date
                    </label>
                  </div>
                  <input
                    type="text"
                    id="date"
                    className="border-[1px] text-sm px-[2px]"
                    placeholder="yyyymmdd"
                    defaultValue={metadataRedux.date}
                    onBlur={setMetadataHandler}
                  />
                </div>
                <div className="">
                  <div>
                    <label htmlFor="run" className="text-xs">
                      Run
                    </label>
                  </div>
                  <input
                    type="text"
                    id="run"
                    className="border-[1px] text-sm px-[2px]"
                    placeholder="run"
                    defaultValue={metadataRedux.run}
                    onBlur={setMetadataHandler}
                  />
                </div>
                <div className="">
                  <div>
                    <label htmlFor="analyzed_date" className="text-xs">
                      Analyzed Date
                    </label>
                  </div>
                  <input
                    type="text"
                    id="analyzed_date"
                    className="border-[1px] text-sm px-[2px]"
                    placeholder="yyyymmdd"
                    defaultValue={metadataRedux.analyzed_date}
                    onBlur={setMetadataHandler}
                  />
                </div>
                <div className="">
                  <div>
                    <label htmlFor="analyzed_by" className="text-xs">
                      Analyzed By
                    </label>
                  </div>
                  <input
                    type="text"
                    id="analyzed_by"
                    className="border-[1px] text-sm px-[2px]"
                    placeholder="initials"
                    defaultValue={metadataRedux.analyzed_by}
                    onBlur={setMetadataHandler}
                  />
                </div>
              </div>
            </div>
          )}

          <button className="p-2 border-1" onClick={toggleInputMenuHandler}>
            {inputsMenuIsOpen ? "^" : "Expand"}
          </button>
        </div>
      </div>
      {/* {props.metadataMenuIsOpen && (
        <Metadata
          setMetadataMenuIsOpen={props.setMetadataMenuIsOpen}
          reduxState={props.reduxState}
        />
      )} */}
    </div>
  );
};

export default UserInputs;
