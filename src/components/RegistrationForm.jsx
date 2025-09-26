import { Button, DatePicker, Input, Modal } from "antd";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

const RegistrationForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    getValues,
    reset,
  } = useForm();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [formData, setFormData] = useState(null);

  const onSubmit = (data) => {
    console.log(data);
    setFormData(data);
    setIsModalVisible(true);
  };

  const handleOk = () => {
    setIsModalVisible(false); // Закрываем модальное окно
    alert("Успешно зарегистрировано"); // Выводим сообщение о регистрации
  };

  const handleCancel = () => {
    setIsModalVisible(false); // Закрываем модальное окно
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Имя</label>
          <Controller
            name="name"
            control={control}
            rules={{
              required: "Поле обязательно для заполнения",
              pattern: {
                value: /^[A-Za-zА-Яа-яЁё\s-]+$/,
                message: "Имя может содержать только буквы, пробелы и дефисы",
              },
            }}
            render={({ field }) => (
              <Input {...field} placeholder="Введите имя" />
            )}
          />
          <p style={{ color: "red" }}>{errors.name?.message}</p>
        </div>

        <div>
          <label>Email</label>
          <Controller
            name="email"
            control={control}
            rules={{
              required: "Поле обязательно для заполнения",
              pattern: {
                value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/,
                message: "Введите корректный email",
              },
            }}
            render={({ field }) => (
              <Input {...field} placeholder="Введите Email" />
            )}
          />
          <p style={{ color: "red" }}>{errors.email?.message}</p>
        </div>

        <div>
          <label>Пароль</label>
          <Controller
            name="password"
            control={control}
            rules={{
              required: "Поле обязательно для заполнения",
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/,
                message:
                  "Пароль должен содержать минимум 6 символов, включая заглавные и строчные буквы и цифры",
              },
            }}
            render={({ field }) => (
              <Input.Password {...field} placeholder="Введите пароль" />
            )}
          />
          <p style={{ color: "red" }}>{errors.password?.message}</p>
        </div>

        <div>
          <label>Подтверждение пароля</label>
          <Controller
            name="confirmPassword"
            control={control}
            rules={{
              required: "Поле обязательно для заполнения",
              validate: (value) =>
                value === getValues("password") || "Пароли не совпадают",
            }}
            render={({ field }) => (
              <Input.Password
                {...field}
                placeholder="Повторно введите пароль"
              />
            )}
          />
          <p style={{ color: "red" }}>{errors.confirmPassword?.message}</p>
        </div>

        <div>
          <label>Дата рождения </label>
          <Controller
            name="date"
            control={control}
            rules={{
              required: "Выберите дату рождения",
            }}
            render={({ field }) => (
              <DatePicker {...field} format="YYYY-MM-DD" />
            )}
          />
          <p style={{ color: "red" }}>{errors.date?.message}</p>
        </div>

        <div>
          <label>Телефон</label>
          <Controller
            name="phoneNumber"
            control={control}
            rules={{
              required: "Введите номер телефона",
              pattern: {
                value:
                  /^((8|\+374|\+994|\+995|\+375|\+7|\+380|\+38|\+996|\+998|\+993)[\- ]?)?\(?\d{3,5}\)?[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}(([\- ]?\d{1})?[\- ]?\d{1})?$/,
                message:
                  "Введите корректный номер телефона используя только цифры",
              },
            }}
            render={({ field }) => <Input {...field} />}
          />
          <p style={{ color: "red" }}>{errors.phoneNumber?.message}</p>
        </div>

        <Button type="primary" htmlType="submit">
          Зарегистрироваться
        </Button>
      </form>

      <Modal
        title="Данные о регистрации"
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </Modal>
    </>
  );
};

export default RegistrationForm;
