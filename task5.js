const database = {
	studentsList: {
		'xamidullo': {
			name: "xamidullo",
			age: 33,
			id: 123,
			tolov: false
		}
	},
    create(user){
        this.studentsList[user.name] = user;
        return this.studentsList;

    },
   