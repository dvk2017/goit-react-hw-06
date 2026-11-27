// SearchBox.jsx

import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { changeFilter } from "../../redux/filtersSlice";

import { useId } from "react";
import css from "./SearchBox.module.css";

export default function SearchBox() {
  const filterId = useId();
  const filter = useSelector((state) => state.filters.name);
  const dispatch = useDispatch();
  const handleChange = (e) => {
    dispatch(changeFilter(e.target.value));
  };

  return (
    <div className={css.fieldGroup}>
      <label htmlFor={filterId} className={css.label}>
        Find contacts by name
      </label>
      <input
        className={css.input}
        id={filterId}
        type="text"
        value={filter}
        onChange={handleChange}
      />
    </div>
  );
}
