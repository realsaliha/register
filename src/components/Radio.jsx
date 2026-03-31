export default function Radio(){
    return(
        <form>
            <p>
                <label>
                    Male <input type="radio" name="gender" value="male" />
                </label>
                <label>
                    Female <input type="radio" name="gender" value="female" />
                </label>
                <label>
                    Other <input type="radio" name="gender" value="other" />
                </label>
            </p>
        </form>
    )
}