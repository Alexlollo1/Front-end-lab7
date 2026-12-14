import React from "react";
import Image from "./Image";

class Content extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            ninthActive: false,
            tenthActive: false,
            imgVisible: true,
            imgWidth: 420
        };
    }

    handleNinthClick = () => {
        const el = document.getElementById("elem-9");
        const nextActive = !this.state.ninthActive;
        this.setState({ ninthActive: nextActive });

        if (el) {
            el.style.backgroundColor = nextActive ? "#1f4e78" : "";
            el.style.color = nextActive ? "#ffffff" : "";
        }
    };

    handleTenthClick = () => {
        const el = document.querySelector(".elem-10");
        const nextActive = !this.state.tenthActive;
        this.setState({ tenthActive: nextActive });

        if (el) {
            el.style.backgroundColor = nextActive ? "#f5d76e" : "";
            el.style.color = nextActive ? "#111111" : "";
        }
    };

    handleAddImage = () => {
        this.setState({ imgVisible: true });
    };

    handleZoomIn = () => {
        this.setState((prevState) => ({
            imgWidth: prevState.imgWidth + 60
        }));
    };

    handleZoomOut = () => {
        this.setState((prevState) => ({
            imgWidth: prevState.imgWidth > 140 ? prevState.imgWidth - 60 : prevState.imgWidth
        }));
    };

    handleRemoveImage = () => {
        this.setState({ imgVisible: false });
    };

    render() {
        const { imgVisible, imgWidth } = this.state;

        return (
            <section className="task-section">
                <h2>Завдання 1. Функціонал ЛР №4 у React (Варіант 18)</h2>

                <h3>Сенчило Олексій</h3>
                <p>Дата та місце народження: 25 грудня 2005 року, м. Київ.</p>
                <p>Освіта: &quot;Інтеллект&quot;, м. Київ; НТУУ «КПІ ім. Ігоря Сікорського», м. Київ.</p>

                <p>Хобі:</p>
                <ul>
                    <li>Програмування та розробка ПЗ</li>
                    <li>Комп&apos;ютерні ігри</li>
                    <li>3D-моделювання та електроніка</li>
                    <li>Вивчення іноземних мов</li>
                </ul>

                <p>Улюблені фільми:</p>
                <ol>
                    <li>«Інтерстеллар» (Interstellar), 2014</li>
                    <li>«Початок» (Inception), 2010</li>
                    <li>«Матриця» (The Matrix), 1999</li>
                </ol>

                <p id="elem-9" onClick={this.handleNinthClick} className="clickable-item">
                    Львів — місто на заході України, адміністративний центр Львівської області та культурна столиця країни.
                    Засноване у середині XIII століття королем Данилом Галицьким і назване на честь його сина Лева.
                </p>

                <div id="image-wrapper" className="elem-10 clickable-item" onClick={this.handleTenthClick}>
                    <Image
                        src={imgVisible ? `${process.env.PUBLIC_URL}/images/photo_rinok.jpg` : null}
                        alt="Площа Ринок у Львові"
                        href="https://city-adm.lviv.ua/"
                        width={imgWidth}
                    />
                </div>

                <div className="controls">
                    <button type="button" onClick={this.handleAddImage}>Додати</button>
                    <button type="button" onClick={this.handleZoomIn}>Збільшити</button>
                    <button type="button" onClick={this.handleZoomOut}>Зменшити</button>
                    <button type="button" onClick={this.handleRemoveImage}>Видалити</button>
                </div>
            </section>
        );
    }
}

export default Content;