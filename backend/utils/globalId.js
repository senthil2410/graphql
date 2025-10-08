
export const fromGlobalId = (globalId) => {
  if (!globalId ) 
  {
    throw new Error("GlobalId required");
  }

  if (globalId.includes(":")) 
  {
    const [type, id] = globalId.split(":");
    if (type && id) 
    {
      return { type, id };
    }
  }

  throw new Error("Invalid format");
};

export const toGlobalId = (type, id) => {
  if (!type || !id) {
    throw new Error("Type and id required");
  }

  return `${type}:${id}`;
};
