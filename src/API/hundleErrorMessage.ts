
export const hundleErrorMessage = <T>(
    thunkApi: {
        rejectWithValue: (text: string) => T
    },
    text: string
): T => {
    return thunkApi.rejectWithValue(text)
}