const instructions = {
	'SET A': 0, // если 0, то след цифра - знач-е акк
	'PRINT A': 1, // console.log(acc)
	'IFN A': 2, // если acc === 0, выполни след инстр, если нет - ничего не делай
	RET: 3, //
	'DEC A': 4,
	JMP: 5, // i + value;
};

const program = [
	// Ставим значения аккумулятора
	instructions['SET A'],
	// В 10
	10,

	// Выводим значение на экран
	instructions['PRINT A'],

	// Если A равно 0
	instructions['IFN A'],

	// Программа завершается
	instructions['RET'],

	// И возвращает 0
	0,

	// Уменьшаем A на 1
	instructions['DEC A'],

	// Устанавливаем курсор выполняемой инструкции
	instructions['JMP'],

	// В значение 2
	2,
];

// Выведет в консоль
// 10
// 9
// 8
// 7
// 6
// 5
// 4
// 3
// 2
// 1
// 0
// И вернет 0

const execute = (program) => {
	let acc = 0;

	for (let i = 0; i < program.length; i++) {
		const curr = program[i];

		switch (curr) {
			case instructions['SET A']:
				i += 1; // получаем индекс значения
				if (i < program.length) {
					acc = program[i];
				}
				break;

			case instructions['PRINT A']:
				console.log(acc);
				break;

			case instructions['IFN A']:
				// если acc === 0 - ничего не делаем, чтобы выполнилась след инструкция

				if (acc !== 0) {
					const nextCode = program[i + 1];

					if (nextCode === 0 || nextCode === 3) {
						i += 2; // с арг - пропускаем 2
					} else {
						i += 1; // без арг - пропускаем 1
					}
				}
				break;

			case instructions['RET']:
				return program[i + 1]; // возвращаем указанное значение

			case instructions['DEC A']:
				acc -= 1;
				break;

			case instructions['JMP']:
				if (i + 1 < program.length) {
					i = program[i + 1] - 1;
				}
				break;
		}
	}
};

execute(program);
