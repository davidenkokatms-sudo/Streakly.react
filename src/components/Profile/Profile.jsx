function Profile() {

    const user = {
        name: "Kate",
        surname: "Miros",
        email: "miros.miros@mail.ru",
    };

    return <div>
        <p>{user.name}</p>
        <p>{user.surname}</p>
        <p>{user.email}</p>
    </div>
}

export default Profile