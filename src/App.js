import logo from './assets/react.svg';
import './index .css';

export const App = () => {
	// Императивный стиль: вычисление текущего года
	const year = new Date().getFullYear();

	// Декларативный стиль: описание интерфейса в JSX
	return (
		<div className="App">
			<header className="App-header">
				<img src={logo} className="App-logo" alt="logo" />
				<p>
					Edit <code>src/App.js</code> and save to reload.
				</p>
				<a
					className="App-link"
					href="https://reactjs.org"
					target="_blank"
					rel="noopener noreferrer"
				>
					Learn React
				</a>
				<p>{year}</p>
			</header>
		</div>
	);
};
