interface Cat {
  meow(): void;
  purr(): void;
}

interface Dog {
  bark(): void;
  fetch(): void;
}

function interactWithPet(pet: Cat | Dog): void {
  if ("meow" in pet) {
    // pet은 Cat입니다
    pet.meow();
    pet.purr();
  } else {
    // pet은 Dog입니다
    pet.bark();
    pet.fetch();
  }
}
