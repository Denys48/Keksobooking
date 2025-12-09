const APPARTMENT_TYPES = ["palace", "flat", "house", "bungalow"];

const APPARTMENT_PHOTOS = ["http://o0.github.io/assets/images/tokyo/hotel1.jpg",
    "http://o0.github.io/assets/images/tokyo/hotel2.jpg",
    "http://o0.github.io/assets/images/tokyo/hotel3.jpg"];

const CHECK_TIMES = ["12:00", "13:00", "14:00"];

const APPARTMENT_FEATURES = ["wifi", "dishwasher", "parking", "washer", "elevator", "conditioner"];

function getRandInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandFloat(min, max) {
    return Number((Math.random() * (max - min) + min).toFixed(5));
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--){
        let j = getRandInt(0, i);
        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

function TestAppartment() {
    this.author = {
        avatar: `img/avatars/user${String(getRandInt(1,8)).padStart(2, "0")}.png`,
    }

    this.location = {
        x: getRandFloat(35.65000, 35.70000),
        y: getRandFloat(139.70000, 139.80000),
    }

    this.offer = {
        title: "House",
        address: `${this.location.x}, ${this.location.y}`,
        price: getRandInt(1, 1000000),
        type: APPARTMENT_TYPES[getRandInt(0, 3)],
        rooms: getRandInt(1, 10),
        guests: getRandInt(1, 10),
        checkin: CHECK_TIMES[getRandInt(0, 2)],
        checkout: CHECK_TIMES[getRandInt(0, 2)],
        features: shuffle(APPARTMENT_FEATURES).slice(0, getRandInt(1, 6)),
        description: "The place from your dreams!",
        photos: shuffle(APPARTMENT_PHOTOS).slice(0, getRandInt(1, 4)),
    }
}

function generateTestArray(quantity) {
    let testArray = [];
    for (let i = 0; i < quantity; i++){
        testArray.push(new TestAppartment());
    }

    return testArray;
};

const newAppartments = generateTestArray(10);
console.log(newAppartments);
