const inquirer = require('inquirer'); 
const colors = require('colors');

const inquireMenu = async () => {
    console.clear();
    console.log('============================'.green);
    console.log('      Select an option'.white);
    console.log('============================\n'.green);

    const question = [
        {
            type: 'list',
            name: 'option',
            message: 'What would you like to do?',
            choices: [
                { value: 1, name: `${'1.'.green} Search city` },
                { value: 2, name: `${'2.'.green} Search history` },
                { value: 0, name: `${'3.'.green} Exit` },
                
            ]
        }
    ];

    const { option } = await inquirer.prompt(question);
    return option;
}

const pausa = async () => {
    const question = [
        {
            type: 'input',
            name: 'enter',
            message: `\nPress ${'ENTER'.green} to continue\n`
        }
    ];

    await inquirer.prompt(question);
}

const leerInput = async (message) => {
    const question = [
        {
            type: 'input',
            name: 'desc',
            message,
            validate(value) {
                if (value.length === 0) {
                    return 'Please enter a value';
                }
                return true;
            }
        }
    ];  

    const { desc } = await inquirer.prompt(question);
        return desc;
}   

const listPlaces = async (places = []) => {
    const choices = places.map((place, i) => {
        const idx = `${i + 1}.`.green;
        return {
            value: place.id,
            name: `${idx} ${place.name}`
        }
    });
   
    choices.unshift({
        value: '0',
        name: '0.'.green + ' Cancel'
    });

    const question = [
        {
            type: 'list',
            name: 'id',
            message: 'Select a place:',
            choices
        }
    ];

    const { id } = await inquirer.prompt(question);
    return id;

}

const confirmar = async (message) => {
    const question = [
        {
            type: 'confirm',
            name: 'ok',
            message
        }
    ];

    const { ok } = await inquirer.prompt(question);
    return ok;
}

const mostrarListadoChecklist = async (tareas = []) => {
    const choices = tareas.map((tarea, i) => {
        const idx = `${i + 1}.`.green;

        return {
            value: tarea.id,
            name: `${idx} ${tarea.desc}`,
            checked: (tarea.completedIn) ? true : false// This can be set to true or false based on the task's completion status
        }
    });

    const question = [
        {
            type: 'checkbox',
            name: 'id',
            message: 'Select tasks',
            choices
        }
    ];

    const { id } = await inquirer.prompt(question);
    return id;

}


module.exports = {
    inquireMenu,
    pausa,
    leerInput,
    listPlaces,
    confirmar,
    mostrarListadoChecklist,
};