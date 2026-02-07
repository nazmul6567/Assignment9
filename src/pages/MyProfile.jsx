import { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";

const MyProfile = () => {
    const { user, updateUserProfile } = useContext(AuthContext);

    const handleUpdateProfile = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const photo = form.photo.value;

        updateUserProfile({ displayName: name, photoURL: photo })
            .then(() => {
                toast.success("Profile Updated Successfully");
                window.location.reload();
            })
            .catch(error => {
                toast.error(error.message);
            });
        form.name.value = '';
    form.photo.value = '';
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-2xl mx-auto bg-base-100 shadow-xl rounded-2xl overflow-hidden">
                <div className="bg-primary h-32 w-full"></div>
                <div className="px-8 pb-8">
                    <div className="relative -mt-16 mb-4">
                        <div className="avatar">
                            <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                                <img src={user?.photoURL} alt="Profile" />
                            </div>
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold">{user?.displayName}</h2>
                        <p className="text-gray-500">{user?.email}</p>
                    </div>

                    <div className="divider">Update Profile</div>

                    <form onSubmit={handleUpdateProfile} className="flex flex-col gap-4">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text my-2">Name:</span>
                            </label>
                            <input type="text" name="name" defaultValue={user?.displayName} placeholder="Your Name" className="md:ml-3 input input-bordered" required />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text my-2">Photo url:</span>
                            </label>
                            <input type="text" name="photo" defaultValue={user?.photoURL} placeholder="Photo URL" className="md:ml-3 input input-bordered" required />
                        </div>
                        
                        <div className="form-control mt-4">
                            <button className="btn btn-primary p-3 bg-blue-700 hover:bg-black text-white md:w-1/3">Update Information</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default MyProfile;
