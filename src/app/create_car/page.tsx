import CreateCar from "@/components/CreateCar";

export default function Page() {
    return (
        <main style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h1 style={{ marginBottom: '20px' }}>Create New Car</h1>
            <CreateCar />
        </main>
    );
}