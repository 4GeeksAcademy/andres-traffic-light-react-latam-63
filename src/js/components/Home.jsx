import React, { useEffect, useState } from "react";
import Button from "./Button";


//create your first component
const Home = () => {

	const [active, setActive] = useState(null)
	const [counter, setCounter] = useState(0)
	const [intervalId, setIntervalId] = useState(null)
	const [isVisible, setIsVisible] = useState('none')


	const startCounter = () => {

		setActive(null);

		if (intervalId === null) {

			let newIntervalId = setInterval(() => {
				setCounter(prevCounter => {
					if (prevCounter === 4) {
						return prevCounter - 3
					} return prevCounter + 1
				});
			}, 1000);
			setIntervalId(newIntervalId)
			return () => { clearInterval(intervalId) }
		}
	}

	const stopCounter = () => {
		clearInterval(intervalId)
		setIntervalId(null)
		setCounter(0)
	}

	const showLight = () => {
		setIsVisible('')
	}
	const hideLight = () => {
		setIsVisible('none')
	}


	return (
		<div className="d-flex justify-content-center align-items-center mt-5 flex-column">
			<div className="pole"></div>
			<div className="traffic-light row pt-3 pb-3">
				<div className={`${counter === 1 ? 'active' : null} red-light ${active === 'red' ? 'active' : null}`} onClick={() => { active === null || active !== 'red' ? setActive('red') : setActive(null); stopCounter(); }}></div>
				<div className={`${counter === 2 ? 'active' : null} yellow-light ${active === 'yellow' ? 'active' : null}`} onClick={() => { active === null || active !== 'yellow' ? setActive('yellow') : setActive(null); stopCounter() }}></div>
				<div className={`${counter === 3 ? 'active' : null} green-light ${active === 'green' ? 'active' : null}`} onClick={() => { active === null || active !== 'green' ? setActive('green') : setActive(null); stopCounter() }}></div>
				<div className={`${counter === 4 ? 'active' : null} purple-light ${active === 'purple' ? 'active' : null}`} onClick={() => { active === null || active !== 'purple' ? setActive('purple') : setActive(null); stopCounter() }} style={{ display: isVisible }}></div>
			</div>
			<Button start={showLight} startCounter={startCounter} stopCounter={stopCounter} hide={hideLight} />
		</div>
	);
};

export default Home;