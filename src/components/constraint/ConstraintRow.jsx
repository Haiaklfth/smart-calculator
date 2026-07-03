function ConstraintRow({ constraint, index, onConstraintChange }) {
  return (
    <tr>
      <td>
        <input
          type="text"
          value={constraint.x1}
          onChange={(event) =>
            onConstraintChange(index, "x1", event.target.value)
          }
        />
      </td>
      <td>
        <input
          type="text"
          value={constraint.x2}
          onChange={(event) =>
            onConstraintChange(index, "x2", event.target.value)
          }
        />
      </td>
      <td>
        <input
          type="text"
          value={constraint.relation}
          onChange={(event) =>
            onConstraintChange(index, "relation", event.target.value)
          }
        />
      </td>
      <td>
        <input
          type="text"
          value={constraint.rhs}
          onChange={(event) =>
            onConstraintChange(index, "rhs", event.target.value)
          }
        />
      </td>
    </tr>
  );
}

export default ConstraintRow;
