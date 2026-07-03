import path from 'path';
import * as grpc from '@grpc/grpc-js';
import {
    GrpcObject,
    ServiceClientConstructor
} from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';

const packageDefinition = protoLoader.loadSync(
    path.join(__dirname, '../src/a.proto')
);

const personProto = grpc.loadPackageDefinition(
    packageDefinition
) as GrpcObject;

const PERSONS = [
    {
        name: 'Venkatesh',
        age: 23
    },
    {
        name: 'Harkirat',
        age: 45
    }
];

// @ts-ignore
function addPerson(call, callback) {
    // console.log("REQUEST:", call.request);
    console.log(JSON.stringify(call.request, null, 2));
    console.log(call);

    let person = {
        name: call.request.name,
        age: call.request.age
    };
    console.log("RESPONSE: ", person);
    

    PERSONS.push(person);

    callback(null, person);
}

const server = new grpc.Server();

server.addService(
    (personProto.AddressBookService as ServiceClientConstructor)
        .service,
    {
        AddPerson: addPerson
    }
);

server.bindAsync(
    '0.0.0.0:50051',
    grpc.ServerCredentials.createInsecure(),
    () => {
        server.start();
    }
);