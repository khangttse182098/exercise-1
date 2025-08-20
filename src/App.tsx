import { SubmitHandler, useForm } from "react-hook-form";
import styles from "./App.module.css";
import { useState } from "react";

type MortgageInputs = {
  loan: Number;
  duration: Number;
  interest: Number;
};

function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<MortgageInputs>();

  const [result, setResult] = useState(-1);

  const onSubmit: SubmitHandler<MortgageInputs> = (data) => {
    const totalMonth = Number(data.duration) * 12;
    const monthlyInterest = Number(data.interest) / 12 / 100;

    console.log(monthlyInterest);

    setResult(
      (Number(data.loan) *
        (monthlyInterest * (1 + monthlyInterest) ** totalMonth)) /
        ((1 + monthlyInterest) ** totalMonth - 1)
    );
  };

  return (
    <div className={styles["container"]}>
      <h1 className={styles["title"]}>Tính Khoản Vay Mua Nhà</h1>
      {/* form */}
      <form onSubmit={handleSubmit(onSubmit)} className={styles["form"]}>
        <div>
          <label htmlFor="loan" className={styles["label"]}>
            Vay
          </label>
          <input
            {...register("loan", { required: true })}
            className={styles["input"]}
          />
        </div>
        <div>
          <label htmlFor="duration" className={styles["label"]}>
            Thời gian
          </label>
          <input
            {...register("duration", { required: true })}
            className={styles["input"]}
          />
        </div>
        <div>
          <label htmlFor="interest" className={styles["label"]}>
            Lãi suất
          </label>
          <input
            {...register("interest", { required: true })}
            className={styles["input"]}
          />
        </div>
        <input type="submit" value="Tính" />
      </form>
      {/* result */}
      {result ?? <div>Tiền bạn phải trả: {result}</div>}
    </div>
  );
}

export default App;
