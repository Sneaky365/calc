import { useState } from "react";
import Button from "./Button";

export default function Display() {
  const [string, setString] = useState("");
  function giveInfo(figure) {
    if (string.match(/\d+ ([+,-]) \d+/) && ["+", "-", "="].includes(figure)) {
      const [num1, sign, num2] = string.split(" ").map((x) => x.trim());
      const result =
        sign === "+"
          ? Number(num1) + Number(num2)
          : Number(num1) - Number(num2);

      
      setString(figure === "=" ? `${result}` : `${result} ${figure} `);
    } else {
      setString(string + (["+", "-"].includes(figure) ? ` ${figure} ` : figure));
    }
  }
  return (
    <>
      <div>
        <textarea readOnly className="display" value={string}></textarea>
      </div>
      <div className="calcGrid">
        <Button value={1} onClick={() => giveInfo(1)} />
        <Button value={2} onClick={() => giveInfo(2)} />
        <Button value={3} onClick={() => giveInfo(3)} />
        <Button value={"+"} onClick={() => giveInfo("+")} />
        <Button value={4} onClick={() => giveInfo(4)} />
        <Button value={5} onClick={() => giveInfo(5)} />
        <Button value={6} onClick={() => giveInfo(6)} />
        <Button value={"-"} onClick={() => giveInfo("-")} />
        <Button value={7} onClick={() => giveInfo(7)} />
        <Button value={8} onClick={() => giveInfo(8)} />
        <Button value={9} onClick={() => giveInfo(9)} />
        <Button value={"="} onClick={() => giveInfo("=")} />
      </div>
    </>
  );
}
