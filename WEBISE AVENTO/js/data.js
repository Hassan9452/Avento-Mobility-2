// Product Data
const PRODUCT_DATA = {
    colors: {
        blue: {
            name: 'Blue',
            image: 'assets/images/Buttons/Blue.jpg'
        },
        darkblue: {
            name: 'Dark Blue',
            image: 'assets/images/Buttons/dark_blue.png'
        },
        white: {
            name: 'White',
            image: 'assets/images/Buttons/White.png'
        },
        black: {
            name: 'Matte Black',
            image: 'assets/images/Buttons/black.png'
        },
        olive: {
            name: 'Olive',
            image: 'assets/images/Buttons/olive.png'
        }
    },
    models: [
        {
            id: 'commuter',
            category: 'tricycle',
            name: 'Colorful Horse Trike',
            badge: 'Customizable',
            description: 'Premium electric tricycle with dual 500W motors, independent suspension with auto balance adjustment, and customizable configurations. Equipped with three vacuum tires, three speed settings, and flexible battery options. (Battery not included, weight: 55 kg)',
            image: 'assets/Products/Colorful Horse.jpg',
            specs: {
                range: '60-70 km',
                motor: 'Dual 500W',
                speed: '45 km/h',
                load: '240 kg',
                weight: '55 kg',
                tires: '14-250',
                battery: '48V/60V',
                brakes: 'Drum/Disc'
            }
        },
        {
            id: 'adventure',
            category: 'tricycle',
            name: 'C5 Electric Trike',
            badge: 'New',
            description: 'Reliable electric tricycle featuring a 500W pure copper high-efficiency motor, hydraulic front fork, and versatile configuration options. Built with a universal 48V–60V battery system, dual braking controls, and convenient reverse and anti-theft functions. for exploration with enhanced suspension and rugged tires for all terrains.',
            image: 'assets/Products/C5.png',
            specs: {
                range: '60-70 km',
                motor: 'Dual 500W',
                speed: '30 km/h',
                load: '240 kg',
                weight: '85 kg',
                tires: '300/8',
                battery: '48V/60V',
                brakes: 'Drum/Disc'
            }
        },
        {
            id: 'c5-blue',
            category: 'tricycle',
            name: 'C5 Blue Electric Trike',
            badge: 'Popular',
            description: 'Blue edition of the C5 electric trike with the same dependable 500W motor setup, hydraulic front fork, and daily-use utility for cargo and passenger comfort.',
            image: 'assets/Products/C5 blue.png',
            specs: {
                range: '60-70 km',
                motor: 'Dual 500W',
                speed: '30 km/h',
                load: '240 kg',
                weight: '85 kg',
                tires: '300/8',
                battery: '48V/60V',
                brakes: 'Drum/Disc'
            }
        },
        {
            id: 'c5-red',
            category: 'tricycle',
            name: 'C5 Red Electric Trike',
            badge: 'Hot',
            description: 'Red edition of the C5 electric trike designed for practical city riding, featuring a stable frame, strong load capacity, and smooth electric assistance for everyday transport.',
            image: 'assets/Products/C5 red.png',
            specs: {
                range: '60-70 km',
                motor: 'Dual 500W',
                speed: '30 km/h',
                load: '240 kg',
                weight: '85 kg',
                tires: '300/8',
                battery: '48V/60V',
                brakes: 'Drum/Disc'
            }
        },
        {
            id: 'colorful-horse-skin',
            category: 'tricycle',
            name: 'Colorful Horse Skin Edition',
            badge: 'Premium',
            description: 'A styled version of the Colorful Horse trike that pairs the familiar dual-motor platform with a distinctive body finish for riders who want a more standout look.',
            image: 'assets/Products/Colorful Horse skin.png',
            specs: {
                range: '60-70 km',
                motor: 'Dual 500W',
                speed: '45 km/h',
                load: '240 kg',
                weight: '55 kg',
                tires: '14-250',
                battery: '48V/60V',
                brakes: 'Drum/Disc'
            }
        }
    ]
};
