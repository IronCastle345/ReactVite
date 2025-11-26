import { useQuery } from "@tanstack/react-query";
import { faker } from "@faker-js/faker";
import { GetUser } from "../hooks/getUser";
import { CompC } from "../components/CompC";

export function UserData() {
    const userApp = GetUser();
    const { isPending, error, data, isFetching } = useQuery({
        queryKey: ['fakeUser'],
        queryFn: async () => {
            await new Promise((resolve) => setTimeout(resolve, 500));
            return {
                name: faker.person.firstName(),
                lastName: faker.person.lastName(),
                email: faker.internet.email(),
                address: faker.location.streetAddress(),
                phone: faker.phone.number()
            }
        }
    });

    if (isPending) return 'Loading...';

    if (error) return 'An error has occurred: ' + error.message;

    return (
        <div className="card">
            <p>{userApp}</p>
            <p>{data.email}</p>
            <p>{data.phone}</p>
            <p>{data.address}</p>
            <div>{isFetching ? 'Updating...' : ''}</div>
            <CompC />
        </div>
    );
}


/*queryFn: async () => {
            const response = await fetch(
                'https://api.github.com/repos/TanStack/query'
            );
            return await response.json();
        },*/